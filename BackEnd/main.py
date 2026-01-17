from fastapi import FastAPI,Depends,HTTPException,status
from sqlalchemy.orm import Session
from config import session,engine
import models,schemas,hashing
from datetime import timedelta
import auth_token


app= FastAPI()

models.Base.metadata.create_all(bind=engine)


def get_db():
    db =session()
    try:
        yield db
    finally: 
        db.close()


@app.get('/')
def show():
    return "hiiiiiiii"

@app.post("/users",response_model=schemas.ShowUser,tags=['user'])
def create_user(user:schemas.User ,db:Session=Depends(get_db)):
    new_user= models.User(email= user.email,password=hashing.Hash.bcrypt(user.password))
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/login",response_model=schemas.Token,tags=['login'])
def login_user(request:schemas.Login ,db:Session=Depends(get_db)):
    user= db.query(models.User).filter(models.User.email == request.email).first()
    if not user:
        raise HTTPException(status_code=404,detail="user not found")
    
    if not hashing.Hash.verify(user.password,request.password):
        raise HTTPException(status_code=401,detail="Invalid Password")
    

    access_token=auth_token.create_access_token(
        data={'sub':str(user.id)},expires_delta= timedelta(minutes=15)
        )
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }
    
@app.post("/post",response_model=schemas.ShowCreatePost,tags=['authorized routes'])    
def create_post(post:schemas.CreatePost,db:Session=Depends(get_db),user_id: int = Depends(auth_token.get_current_user)):
    new_post=models.CreatePost(category=post.category,description=post.description,owner_id=user_id)
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post