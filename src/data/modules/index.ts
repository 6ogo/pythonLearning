import { Module } from '../types';

import { coreModule1 } from './core/core1-installing-python';
import { coreModule2 } from './core/core2-vscode-setup';
import { coreModule3 } from './core/core3-what-is-python';
import { coreModule4 } from './core/core4-variables';
import { coreModule5 } from './core/core5-control-flow';
import { coreModule6 } from './core/core6-functions';

import { dsModule1 } from './data-science/ds1-pandas';
import { dsModule2 } from './data-science/ds2-visualization';
import { dsModule3 } from './data-science/ds3-statistics';
import { dsModule4 } from './data-science/ds4-ml-intro';
import { dsModule5 } from './data-science/ds5-data-pipelines';

import { webModule1 } from './web-dev/web1-flask';
import { webModule2 } from './web-dev/web2-databases';
import { webModule3 } from './web-dev/web3-rest-apis';
import { webModule4 } from './web-dev/web4-frontend-integration';
import { webModule5 } from './web-dev/web5-deployment';

import { autoModule1 } from './automation/auto1-file-ops';
import { autoModule2 } from './automation/auto2-excel';
import { autoModule3 } from './automation/auto3-web-scraping';
import { autoModule4 } from './automation/auto4-email';
import { autoModule5 } from './automation/auto5-enterprise';

import { devopsModule1 } from './devops/devops1-git';
import { devopsModule2 } from './devops/devops2-virtual-envs';
import { devopsModule3 } from './devops/devops3-docker';
import { devopsModule4 } from './devops/devops4-cicd';
import { devopsModule5 } from './devops/devops5-cloud';

const ALL_MODULES: Module[] = [
  coreModule1, coreModule2, coreModule3, coreModule4, coreModule5, coreModule6,
  dsModule1, dsModule2, dsModule3, dsModule4, dsModule5,
  webModule1, webModule2, webModule3, webModule4, webModule5,
  autoModule1, autoModule2, autoModule3, autoModule4, autoModule5,
  devopsModule1, devopsModule2, devopsModule3, devopsModule4, devopsModule5,
];

export function getAllModules(): Module[] {
  return ALL_MODULES;
}

export function getModuleById(id: string): Module | undefined {
  return ALL_MODULES.find(m => m.id === id);
}
