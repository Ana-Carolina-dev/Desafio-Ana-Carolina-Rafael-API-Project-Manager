import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../users/entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<Task>,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  async create(dto: CreateTaskDto) {
    await this.checkUsers([dto.createdBy, ...(dto.participants ?? [])]);
    return this.taskModel.create(dto as any);
  }

  findAll() {
    return this.taskModel.find().populate(['createdBy', 'participants']);
  }

  async findOne(id: string) {
    const task = await this.taskModel.findById(id).populate(['createdBy', 'participants']);
    if (!task) throw new NotFoundException('Tarefa não encontrada');
    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    await this.checkUsers(dto.participants ?? []);
    return this.save(id, dto);
  }

  async addParticipants(id: string, participants: string[]) {
    await this.checkUsers(participants);
    return this.save(id, { $addToSet: { participants: { $each: participants } } });
  }

  async remove(id: string) {
    const task = await this.taskModel.findByIdAndDelete(id);
    if (!task) throw new NotFoundException('Tarefa não encontrada');
    return task;
  }

  private async save(id: string, changes: object) {
    const task = await this.taskModel
      .findByIdAndUpdate(id, changes as any, { returnDocument: 'after', runValidators: true })
      .populate(['createdBy', 'participants']);
    if (!task) throw new NotFoundException('Tarefa não encontrada');
    return task;
  }

  private async checkUsers(ids: string[]) {
    const unique = [...new Set(ids)];
    const total = await this.userModel.countDocuments({ _id: { $in: unique } });
    if (total !== unique.length) throw new BadRequestException('Usuário não encontrado');
  }
}