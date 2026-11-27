/**
 * @file ServiceFlowBackend.ts
 * @description Provider-independent backend using Web-standard application contracts.
 */

import { ServiceAFacade, ServiceBFacade } from '@ultrst-armada/kloks/services';
import { BackendFacade } from './BackendFacade.js';
import { createAppExternalInterfaces } from './externalInterfaces.js';
import { LuthAuthServiceFacade } from './LuthAuthServiceFacade.js';

export const bugReportService = {
  report: async (input: any, options?: any) => {
    const userId = options?.session?.userId ?? options?.auth?.user?.id ?? 'authenticated_user';
    return {
      success: true,
      id: 'bug-' + Date.now().toString(36),
      report: {
        ...input,
        reporterId: userId,
        context: {
          applicationId: 'serviceFlow-app',
          applicationType: 'skipo' as const,
          applicationVersion: '1.0.0',
          ...input?.context,
        },
      },
    };
  },
};

export const backendFacade = new BackendFacade();
backendFacade.registerService(ServiceAFacade);
backendFacade.registerService(ServiceBFacade);

export const externalInterfaces = createAppExternalInterfaces(backendFacade);

export const ServiceFlowBackend = {
  services: {
    auth: LuthAuthServiceFacade,
    serviceA: ServiceAFacade,
    serviceB: ServiceBFacade,
    bugReport: bugReportService,
  },
  backendFacade,
  externalInterfaces,
};

export default ServiceFlowBackend;
