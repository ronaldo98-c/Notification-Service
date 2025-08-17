import { Module } from '@nestjs/common';
import { KafkaConsumerService } from './kafka.consumer.service';
import { EventsGateway } from '../events/events.gateway';

@Module({
  providers: [KafkaConsumerService, EventsGateway],
})
export class KafkaModule {}