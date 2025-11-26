import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EpisodesModule } from './episodes/episodes.module';
import { TopicsController } from './topics/topics.controller';
import { TopicsModule } from './topics/topics.module';

@Module({
  imports: [EpisodesModule, TopicsModule],
  controllers: [AppController, TopicsController],
  providers: [AppService],
})
export class AppModule {}
