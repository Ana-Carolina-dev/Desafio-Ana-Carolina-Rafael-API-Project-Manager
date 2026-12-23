import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { CreateTaskDto } from './dto/create-task.dto';
import {
  UpdateParticipantsDto, UpdateProgressDto, UpdateStatusDto, UpdateTaskDto,
} from './dto/update-task.dto';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasksService.create(dto);
  }

  @Get()
  findAll() {
    return this.tasksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.tasksService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateTaskDto) {
    return this.tasksService.update(id, dto);
  }

  @Patch(':id/status')
  updateStatus(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateStatusDto) {
    return this.tasksService.update(id, dto);
  }

  @Patch(':id/progress')
  updateProgress(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateProgressDto) {
    return this.tasksService.update(id, dto);
  }

  @Patch(':id/participants')
  addParticipants(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateParticipantsDto) {
    return this.tasksService.addParticipants(id, dto.participants);
  }

  @Delete(':id')
  remove(@Param('id', ParseObjectIdPipe) id: string) {
    return this.tasksService.remove(id);
  }
}