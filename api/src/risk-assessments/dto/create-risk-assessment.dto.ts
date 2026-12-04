import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator'

export class CreateRiskAssessmentDto {
  @IsString()
  @IsNotEmpty()
  title!: string

  @IsString()
  @IsNotEmpty()
  hazardType!: string

  @IsString()
  @IsOptional()
  agent?: string

  @IsString()
  @IsOptional()
  location?: string

  @IsString()
  @IsOptional()
  description?: string

  @IsString()
  @IsOptional()
  incidentDetails?: string

  @IsInt()
  @Min(1)
  @Max(5)
  likelihood!: number

  @IsInt()
  @Min(1)
  @Max(5)
  severity!: number

  @IsInt()
  @IsOptional()
  userId?: number
}
