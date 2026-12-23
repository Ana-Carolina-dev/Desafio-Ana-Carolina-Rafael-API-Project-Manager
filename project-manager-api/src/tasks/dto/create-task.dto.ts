import {
  IsArray, IsDateString, IsEnum, IsMongoId, IsNotEmpty,
  IsNumber, ValidateIf, IsString, Max, Min,
} from 'class-validator';
import { TaskPriority, TaskStatus } from '../entities/task.entity';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @ValidateIf((_, v) => v !== undefined)
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsEnum(TaskPriority)
  priority!: TaskPriority;

  @ValidateIf((_, v) => v !== undefined)
  @IsNumber()
  @Min(0)
  @Max(100)
  progress?: number;

  @IsMongoId()
  createdBy!: string;

  @ValidateIf((_, v) => v !== undefined)
  @IsArray()
  @IsMongoId({ each: true })
  participants?: string[];

  @IsDateString()
  startDate!: string;

  @IsDateString()
  endDate!: string;
}
