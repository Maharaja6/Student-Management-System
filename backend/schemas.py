from pydantic import BaseModel

class Student(BaseModel):
    name: str
    email: str
    age: int
    course: str

class AdminCreate(BaseModel):
    username: str
    password: str