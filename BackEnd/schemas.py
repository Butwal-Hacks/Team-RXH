from pydantic import BaseModel,ConfigDict
from datetime import datetime



class User(BaseModel):
    email:str
    password:str


class ShowUser(BaseModel) :
    email:str
    password:str

    model_config = ConfigDict(from_attributes=True)

class Login(BaseModel) :

    email:str
    password:str


class Token(BaseModel):
    access_token: str
    token_type: str


class CreatePost(BaseModel) :
       category: str
       description:str

       
class ShowCreatePost(BaseModel):
       id: int
       category: str
       description:str
       owner_id: int
       anonymous_username: str
       time: datetime
       initialHeart: int
       initialCare: int
       initialSad: int
       initialUserReaction: int
       model_config = ConfigDict(from_attributes=True)
           

class StoryResponse(BaseModel):
    anonymous_username: str
    category: str
    description: str
    time: datetime
    initialHeart: int
    initialCare: int
    initialSad: int
    initialUserReaction: int       





    