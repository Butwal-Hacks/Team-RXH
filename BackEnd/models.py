from sqlalchemy import Column,String,Integer,ForeignKey,DateTime
from datetime import datetime,timezone
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func


Base= declarative_base()
class User(Base):

    __tablename__ = 'users'
     
    id = Column(Integer,primary_key=True,index=True)
    email = Column(String)
    password = Column(String)

class CreatePost (Base):
    __tablename__ = 'posts'

    id= Column(Integer,primary_key=True,index=True)
    anonymous_username = Column(String, default="Anonymous")
    category = Column(String, nullable=False)
    description = Column(String, nullable=False)

    time = Column(DateTime(timezone=True), server_default=func.now())

    initialHeart = Column(Integer, default=0)
    initialCare = Column(Integer, default=0)
    initialSad = Column(Integer, default=0)
    initialUserReaction = Column(Integer, default=0)

    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False) 







