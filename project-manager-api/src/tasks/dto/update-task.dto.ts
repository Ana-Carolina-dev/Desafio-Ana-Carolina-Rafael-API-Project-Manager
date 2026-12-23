import { OmitType, PartialType } from '@nestjs/mapped-types';
import { ArrayNotEmpty, IsArray, IsEnum, IsMongoId, IsNumber, Max, Min } from 'class-validator';
import { TaskStatus } from '../entities/task.entity';
import { CreateTaskDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(
  OmitType(CreateTaskDto, ['createdBy'] as const), { skipNullProperties: false },
) {}

export class UpdateStatusDto {
  @IsEnum(TaskStatus)
  status!: TaskStatus;
}

export class UpdateProgressDto {
  @IsNumber()
  @Min(0)
  @Max(100)
  progress!: number;
}

export class UpdateParticipantsDto {
  @IsArray()
  @ArrayNotEmpty()
  @IsMongoId({ each: true })
  participants!: string[];
}
