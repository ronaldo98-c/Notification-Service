import { Injectable, OnModuleInit } from '@nestjs/common';
import { Consumer, Kafka, EachMessagePayload } from 'kafkajs';
import { EventsGateway } from '../events/events.gateway';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private eventsGateway: EventsGateway) {
    const kafka = new Kafka({
      brokers: [process.env.KAFKA_BROKER ?? ''],
    });
    this.consumer = kafka.consumer({ groupId: 'notification-group' });
  }

  async onModuleInit() {
    await this.consumer.connect();
    await this.subscribeToTopics();
  }

  private async subscribeToTopics() {
    await Promise.all([
      this.consumer.subscribe({ topic: 'todo-events', fromBeginning: true }),
      this.consumer.subscribe({ topic: 'person-events', fromBeginning: true }),
    ]);

    await this.consumer.run({
      eachMessage: async ({ topic, message }: EachMessagePayload) => {
        this.processMessage(topic, message?.value?.toString() ?? '');
      },
    });
  }

  private processMessage(topic: string, message: string) {
    try {
      const event = JSON.parse(message);
      console.log(`Received event from ${topic}:`, event);
      this.eventsGateway.broadcast(event);
    } catch (error) {
      console.error('Error processing message:', error);
    }
  }
}