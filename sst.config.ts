// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./.sst/platform/config.d.ts" />
export default $config({
  app(input) {
    return {
      name: "todo",
      removal: input?.stage === "production" ? "retain" : "remove",
      home: "aws",
      providers: {
        aws: {
          profile: "amanbrar-dev", // Using your brand new AWS SSO profile!
        },
        cloudflare: "6.14.0",
      },
    };
  },
  async run() {
    // 1. Create the DynamoDB Database (100% Serverless and Free Tier friendly)
    const table = new sst.aws.Dynamo("Todos", {
      fields: {
        id: "string", // Every ToDo task will have a unique string ID
      },
      primaryIndex: { hashKey: "id" },
      transform: {
        table: {
          pointInTimeRecovery: {
            enabled: $app?.stage === "production" ? true : false,
          }, // <-- Turns off the time machine!
        },
      },
    });
    // 2. Deploy Next.js and magically link the Database to it
    const site = new sst.aws.Nextjs("MyWeb", {
      link: [table], // This line grants your Next.js app secure access to the DB!
      domain: {
        name: "amanbrar.pro", // <-- Replace with your actual domain
        dns: sst.cloudflare.dns(),
      },
    });
  },
});
