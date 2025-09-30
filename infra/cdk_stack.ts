import * as cdk from 'aws-cdk-lib';
import { Stack, StackProps } from 'aws-cdk-lib';
import * as ecs from 'aws-cdk-lib/aws-ecs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as ecr from 'aws-cdk-lib/aws-ecr';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';


export class LlmApiStack extends Stack {
constructor(scope: Construct, id: string, props?: StackProps) {
super(scope, id, props);


const vpc = new ec2.Vpc(this, 'LlmVpc', { maxAzs: 2 });


const cluster = new ecs.Cluster(this, 'LlmCluster', {
vpc,
});


const repo = new ecr.Repository(this, 'LlmRepo');


const taskRole = new iam.Role(this, 'LlmTaskRole', {
assumedBy: new iam.ServicePrincipal('ecs-tasks.amazonaws.com'),
});


const taskDef = new ecs.FargateTaskDefinition(this, 'LlmTaskDef', {
memoryLimitMiB: 8192,
cpu: 4096,
taskRole,
});


taskDef.addContainer('LlmContainer', {
image: ecs.ContainerImage.fromEcrRepository(repo),
portMappings: [{ containerPort: 80 }],
});


new ecs.FargateService(this, 'LlmService', {
cluster,
taskDefinition: taskDef,
});
}
}