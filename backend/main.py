from fastapi import FastAPI, Depends, HTTPException
from database import engine, Base, get_db
from sqlalchemy.orm import Session
from models import Student as StudentModel, Admin as AdminModel
from schemas import Student as StudentSchema, AdminCreate
from fastapi.middleware.cors import CORSMiddleware
from security import (hash_password, verify_password, create_access_token, decode_access_token)
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()

def get_current_admin(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    payload = decode_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    username = payload.get("sub")

    if username is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    return username

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://student-management-system-pearl-eight-32.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.get("/db-test")
def test_database():
    try:
        with engine.connect() as connection:
            return {"message": "MySQL Connected Successfully!"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/")
def home():
    return {"message": "Welcome to Student Management System"}

@app.get("/students")
def get_students(db: Session = Depends(get_db), current_admin: str = Depends(get_current_admin)):
    students = db.query(StudentModel).all()

    return students

@app.post("/students")
def create_student(
    student: StudentSchema,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin)
):
    # Check whether email already exists
    existing_student = db.query(StudentModel).filter(
        StudentModel.email == student.email
    ).first()

    if existing_student:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    # Create new student
    new_student = StudentModel(
        name=student.name,
        email=student.email,
        age=student.age,
        course=student.course
    )

    db.add(new_student)
    db.commit()
    db.refresh(new_student)

    return {
        "message": "Student registered successfully",
        "student": {
            "id": new_student.id,
            "name": new_student.name,
            "email": new_student.email,
            "age": new_student.age,
            "course": new_student.course
        }
    }


@app.put("/students/{student_id}")
def update_student(
    student_id: int,
    student: StudentSchema,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin)
):
    
    existing_student = db.query(StudentModel).filter(
        StudentModel.id == student_id
    ).first()

    if existing_student is None:
        return {"message": "Student not found"}

    duplicate_email = db.query(StudentModel).filter(
        StudentModel.email==student.email,
        StudentModel.id != student_id
    ).first()

    if duplicate_email:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )   

    existing_student.name = student.name
    existing_student.email = student.email
    existing_student.age = student.age
    existing_student.course = student.course

    db.commit()
    db.refresh(existing_student)

    return {
        "message": "Student updated successfully",
        "student": existing_student
    }

@app.delete("/students/{student_id}")
def delete_student(
    student_id: int,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin)
):
    student = db.query(StudentModel).filter(
        StudentModel.id == student_id
    ).first()

    if student is None:
        return {"message": "Student not found"}

    db.delete(student)
    db.commit()

    return {
        "message": "Student deleted successfully"
    }

@app.post("/admin/register")
def create_admin(
    admin: AdminCreate,
    db: Session = Depends(get_db)
):
    # Check whether username already exists
    existing_admin = db.query(AdminModel).filter(
        AdminModel.username == admin.username
    ).first()

    if existing_admin:
        raise HTTPException(
            status_code=409,
            detail="Username already exists"
        )

    # Hash the password
    hashed_password = hash_password(admin.password)

    # Create new admin
    new_admin = AdminModel(
        username=admin.username,
        hashed_password=hashed_password
    )

    db.add(new_admin)
    db.commit()
    db.refresh(new_admin)

    return {
        "message": "Admin created successfully",
        "admin": {
            "id": new_admin.id,
            "username": new_admin.username
        }
    }


@app.post("/admin/login")
def admin_login(
    admin: AdminCreate,
    db: Session = Depends(get_db)
):
    # Find admin by username
    existing_admin = db.query(AdminModel).filter(
        AdminModel.username == admin.username
    ).first()

    if not existing_admin:
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    # Verify password
    password_correct = verify_password(
        admin.password,
        existing_admin.hashed_password
    )

    if not password_correct:
        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    # Create JWT access token
    access_token = create_access_token(
        data={"sub": existing_admin.username}
    )

    # Return token to frontend
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }
