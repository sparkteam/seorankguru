import { seoClusters } from "./clusters-seo.mjs";
import { aiClusters } from "./clusters-ai.mjs";
import { bloggingClusters } from "./clusters-blogging.mjs";
import { webClusters } from "./clusters-web.mjs";
import { marketingClusters } from "./clusters-marketing.mjs";

export const clusters = {
  ...seoClusters,
  ...aiClusters,
  ...bloggingClusters,
  ...webClusters,
  ...marketingClusters
};
