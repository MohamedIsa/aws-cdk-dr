import * as cdk from 'aws-cdk-lib';
import { EnvironmentConfig } from '../types/env-config';

export const DEV_USE1 = {
  env: {
    account: '000000000000',
    region: 'us-east-1',
  },
  config: {
    owner: 'Mohamed-isa',
    environment: 'dev',
    storage: {
      versioned: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    },
  },
} satisfies cdk.StackProps & {
  config: EnvironmentConfig;
};
