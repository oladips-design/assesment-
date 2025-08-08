import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateSubmitDataDto } from './dto/create-submission.dto';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { SubmitData } from './entities/submission.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class SubmissionService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(SubmitData)
    private readonly submitDataRepo: Repository<SubmitData>,
  ) {}

  async submit(createSubmissionDto: CreateSubmitDataDto) {
    const logger = new Logger('Submit Data');

    try {
      if (!createSubmissionDto) {
        console.log(createSubmissionDto);
        logger.log('createSubmissionDto is undefined or null');
        throw new InternalServerErrorException('Invalid request data');
      }

      logger.log(`Received DTO: ${JSON.stringify(createSubmissionDto)}`);

      const { email, name, phoneNumber } = createSubmissionDto;
      logger.log(`submit email: ${email}`);

      const existingEmail = await this.submitDataRepo.findOne({
        where: { email },
      });

      if (existingEmail) {
        logger.log(`email ${email} exists in the DB`);
        throw new ConflictException('This email exists');
      }

      const newSubmission = this.submitDataRepo.create({
        name,
        email,
        phoneNumber,
      });

      const saveData = await this.submitDataRepo.save(newSubmission);
      logger.log(`Successfully created: ${saveData.id}`);

      return saveData;
    } catch (error) {
      logger.error(`Failed to save: ${error.message}`, error.stack);

      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to submit');
    }
  }
}
