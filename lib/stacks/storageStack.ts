import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';
import { PEOPLE } from '../config/people';
import { EnvironmentConfig } from '../types/env-config';

interface MyS3StackProps extends cdk.StackProps {
  config: EnvironmentConfig;
}
export class MyS3Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: MyS3StackProps) {
    super(scope, id, props);

    const { owner,environment } = props.config;

    cdk.Tags.of(this).add('Owner', owner);
    cdk.Tags.of(this).add('OwnerEmail', PEOPLE[owner]);
    cdk.Tags.of(this).add('Environment', environment);

    const bucket = new s3.Bucket(this, 'MyBucket', {
      versioned: true,
      encryption: s3.BucketEncryption.S3_MANAGED,
      removalPolicy: cdk.RemovalPolicy.RETAIN, // Use RETAIN for production
      autoDeleteObjects: false,                   // Required with DESTROY
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      enforceSSL: true,
    });
  }
}
