import { PEOPLE } from "../config/people";
import * as cdk from 'aws-cdk-lib';

export interface EnvironmentConfig {
  owner: keyof typeof PEOPLE;
  environment: string;
  storage: {
    versioned: boolean;
    removalPolicy: cdk.RemovalPolicy;
    autoDeleteObjects: boolean;
  };
}
