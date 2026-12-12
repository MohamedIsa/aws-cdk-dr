#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { MyS3Stack } from '../lib/stacks/storageStack';
import { DEV_USE1 } from '../lib/enviroments/dev-use1';

const app = new cdk.App();

new MyS3Stack(app, 'dev-use1', DEV_USE1);
