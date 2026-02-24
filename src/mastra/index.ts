import { Mastra } from '@mastra/core';
import { VercelDeployer } from '@mastra/deployer-vercel';

export const mastra = new Mastra({
  deployer: new VercelDeployer({
    maxDuration: 60,
  }),
});
