import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentsService {
  private students: Student[] = [
    { id: 1, name: 'Alya Putri', email: 'alya@example.com', major: 'Informatika' },
    { id: 2, name: 'Bima Pratama', email: 'bima@example.com', major: 'Sistem Informasi' },
    { id: 3, name: 'Citra Lestari', email: 'citra@example.com', major: 'Teknik Komputer' },
  ];
  private nextId = 4;

  findAll(name?: string): Student[] {
    if (!name?.trim()) return this.students;
    const query = name.trim().toLowerCase();
    return this.students.filter((student) => student.name.toLowerCase().includes(query));
  }

  findOne(id: number): Student {
    const student = this.students.find((item) => item.id === id);
    if (!student) throw new NotFoundException(`Mahasiswa dengan id ${id} tidak ditemukan`);
    return student;
  }

  create(dto: CreateStudentDto): Student {
    const student = { id: this.nextId++, ...dto };
    this.students.push(student);
    return student;
  }

  update(id: number, dto: UpdateStudentDto): Student {
    const student = this.findOne(id);
    Object.assign(student, dto);
    return student;
  }

  remove(id: number): Student {
    const student = this.findOne(id);
    this.students = this.students.filter((item) => item.id !== id);
    return student;
  }
}
