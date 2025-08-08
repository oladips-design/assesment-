import { PartialType } from '@nestjs/mapped-types';
import { CreateSubmitDataDto } from './create-submission.dto';

export class UpdateSubmissionDto extends PartialType(CreateSubmitDataDto) {}
