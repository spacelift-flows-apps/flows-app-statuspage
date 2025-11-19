// Pages blocks
import { getAListOfPages } from "./pages/get-a-list-of-pages";
import { updateAPage } from "./pages/update-a-page";
import { updateAPagePut } from "./pages/update-a-page-put";
import { getAPage } from "./pages/get-a-page";

// Page Access Users blocks
import { addAPageAccessUser } from "./page-access-users/add-a-page-access-user";
import { getAListOfPageAccessUsers } from "./page-access-users/get-a-list-of-page-access-users";
import { updatePageAccessUser } from "./page-access-users/update-page-access-user";
import { updatePageAccessUserPut } from "./page-access-users/update-page-access-user-put";
import { deletePageAccessUser } from "./page-access-users/delete-page-access-user";
import { getPageAccessUser } from "./page-access-users/get-page-access-user";

// Page Access User Components blocks
import { addComponentsForPageAccessUser } from "./page-access-user-components/add-components-for-page-access-user";
import { addComponentsForPageAccessUserPut } from "./page-access-user-components/add-components-for-page-access-user-put";
import { replaceComponentsForPageAccessUser } from "./page-access-user-components/replace-components-for-page-access-user";
import { removeComponentsForPageAccessUser } from "./page-access-user-components/remove-components-for-page-access-user";
import { getComponentsForPageAccessUser } from "./page-access-user-components/get-components-for-page-access-user";
import { removeComponentForPageAccessUser } from "./page-access-user-components/remove-component-for-page-access-user";

// Page Access User Metrics blocks
import { addMetricsForPageAccessUser } from "./page-access-user-metrics/add-metrics-for-page-access-user";
import { addMetricsForPageAccessUserPut } from "./page-access-user-metrics/add-metrics-for-page-access-user-put";
import { replaceMetricsForPageAccessUser } from "./page-access-user-metrics/replace-metrics-for-page-access-user";
import { deleteMetricsForPageAccessUser } from "./page-access-user-metrics/delete-metrics-for-page-access-user";
import { getMetricsForPageAccessUser } from "./page-access-user-metrics/get-metrics-for-page-access-user";
import { deleteMetricForPageAccessUser } from "./page-access-user-metrics/delete-metric-for-page-access-user";

// Page Access Groups blocks
import { getAListOfPageAccessGroups } from "./page-access-groups/get-a-list-of-page-access-groups";
import { createAPageAccessGroup } from "./page-access-groups/create-a-page-access-group";
import { getAPageAccessGroup } from "./page-access-groups/get-a-page-access-group";
import { updateAPageAccessGroup } from "./page-access-groups/update-a-page-access-group";
import { updateAPageAccessGroupPut } from "./page-access-groups/update-a-page-access-group-put";
import { removeAPageAccessGroup } from "./page-access-groups/remove-a-page-access-group";

// Page Access Group Components blocks
import { addComponentsToPageAccessGroup } from "./page-access-group-components/add-components-to-page-access-group";
import { addComponentsToPageAccessGroupPut } from "./page-access-group-components/add-components-to-page-access-group-put";
import { replaceComponentsForAPageAccessGroup } from "./page-access-group-components/replace-components-for-a-page-access-group";
import { deleteComponentsForAPageAccessGroup } from "./page-access-group-components/delete-components-for-a-page-access-group";
import { listComponentsForAPageAccessGroup } from "./page-access-group-components/list-components-for-a-page-access-group";
import { removeAComponentFromAPageAccessGroup } from "./page-access-group-components/remove-a-component-from-a-page-access-group";

// Subscribers blocks
import { resendConfirmationsToAListOfSubscribers } from "./subscribers/resend-confirmations-to-a-list-of-subscribers";
import { unsubscribeAListOfSubscribers } from "./subscribers/unsubscribe-a-list-of-subscribers";
import { reactivateAListOfSubscribers } from "./subscribers/reactivate-a-list-of-subscribers";
import { getAHistogramOfSubscribersByTypeAndThenState } from "./subscribers/get-a-histogram-of-subscribers-by-type-and-then-state";
import { getACountOfSubscribersByType } from "./subscribers/get-a-count-of-subscribers-by-type";
import { getAListOfUnsubscribedSubscribers } from "./subscribers/get-a-list-of-unsubscribed-subscribers";
import { createASubscriber } from "./subscribers/create-a-subscriber";
import { getAListOfSubscribers } from "./subscribers/get-a-list-of-subscribers";
import { resendConfirmationToASubscriber } from "./subscribers/resend-confirmation-to-a-subscriber";
import { unsubscribeASubscriber } from "./subscribers/unsubscribe-a-subscriber";
import { updateASubscriber } from "./subscribers/update-a-subscriber";
import { getASubscriber } from "./subscribers/get-a-subscriber";

// Templates blocks
import { createATemplate } from "./templates/create-a-template";
import { getAListOfTemplates } from "./templates/get-a-list-of-templates";

// Incidents blocks
import { createAnIncident } from "./incidents/create-an-incident";
import { getAListOfIncidents } from "./incidents/get-a-list-of-incidents";
import { getAListOfActiveMaintenances } from "./incidents/get-a-list-of-active-maintenances";
import { getAListOfUpcomingIncidents } from "./incidents/get-a-list-of-upcoming-incidents";
import { getAListOfScheduledIncidents } from "./incidents/get-a-list-of-scheduled-incidents";
import { getAListOfUnresolvedIncidents } from "./incidents/get-a-list-of-unresolved-incidents";
import { deleteAnIncident } from "./incidents/delete-an-incident";
import { updateAnIncident } from "./incidents/update-an-incident";
import { updateAnIncidentPut } from "./incidents/update-an-incident-put";
import { getAnIncident } from "./incidents/get-an-incident";

// Incident Updates blocks
import { updateAPreviousIncidentUpdate } from "./incident-updates/update-a-previous-incident-update";
import { updateAPreviousIncidentUpdatePut } from "./incident-updates/update-a-previous-incident-update-put";

// Incident Subscribers blocks
import { createAnIncidentSubscriber } from "./incident-subscribers/create-an-incident-subscriber";
import { getAListOfIncidentSubscribers } from "./incident-subscribers/get-a-list-of-incident-subscribers";
import { unsubscribeAnIncidentSubscriber } from "./incident-subscribers/unsubscribe-an-incident-subscriber";
import { getAnIncidentSubscriber } from "./incident-subscribers/get-an-incident-subscriber";
import { resendConfirmationToAnIncidentSubscriber } from "./incident-subscribers/resend-confirmation-to-an-incident-subscriber";

// Incident Postmortem blocks
import { getPostmortem } from "./incident-postmortem/get-postmortem";
import { createPostmortem } from "./incident-postmortem/create-postmortem";
import { deletePostmortem } from "./incident-postmortem/delete-postmortem";
import { publishPostmortem } from "./incident-postmortem/publish-postmortem";
import { revertPostmortem } from "./incident-postmortem/revert-postmortem";

// Components blocks
import { createAComponent } from "./components/create-a-component";
import { getAListOfComponents } from "./components/get-a-list-of-components";
import { updateAComponent } from "./components/update-a-component";
import { updateAComponentPut } from "./components/update-a-component-put";
import { deleteAComponent } from "./components/delete-a-component";
import { getAComponent } from "./components/get-a-component";
import { getUptimeDataForAComponent } from "./components/get-uptime-data-for-a-component";
import { removePageAccessUsersFromComponent } from "./components/remove-page-access-users-from-component";
import { addPageAccessUsersToAComponent } from "./components/add-page-access-users-to-a-component";
import { removePageAccessGroupsFromAComponent } from "./components/remove-page-access-groups-from-a-component";
import { addPageAccessGroupsToAComponent } from "./components/add-page-access-groups-to-a-component";

// Component Groups blocks
import { createAComponentGroup } from "./component-groups/create-a-component-group";
import { getAListOfComponentGroups } from "./component-groups/get-a-list-of-component-groups";
import { updateAComponentGroup } from "./component-groups/update-a-component-group";
import { updateAComponentGroupPut } from "./component-groups/update-a-component-group-put";
import { deleteAComponentGroup } from "./component-groups/delete-a-component-group";
import { getAComponentGroup } from "./component-groups/get-a-component-group";
import { getUptimeDataForAComponentGroup } from "./component-groups/get-uptime-data-for-a-component-group";

// Metrics blocks
import { addDataPointsToMetrics } from "./metrics/add-data-points-to-metrics";
import { getAListOfMetrics } from "./metrics/get-a-list-of-metrics";
import { updateAMetric } from "./metrics/update-a-metric";
import { updateAMetricPut } from "./metrics/update-a-metric-put";
import { deleteAMetric } from "./metrics/delete-a-metric";
import { getAMetric } from "./metrics/get-a-metric";
import { resetDataForAMetric } from "./metrics/reset-data-for-a-metric";
import { addDataToAMetric } from "./metrics/add-data-to-a-metric";
import { listMetricsForAMetricProvider } from "./metrics/list-metrics-for-a-metric-provider";
import { createAMetricForAMetricProvider } from "./metrics/create-a-metric-for-a-metric-provider";

// Metric Providers blocks
import { getAListOfMetricProviders } from "./metric-providers/get-a-list-of-metric-providers";
import { createAMetricProvider } from "./metric-providers/create-a-metric-provider";
import { getAMetricProvider } from "./metric-providers/get-a-metric-provider";
import { updateAMetricProvider } from "./metric-providers/update-a-metric-provider";
import { updateAMetricProviderPut } from "./metric-providers/update-a-metric-provider-put";
import { deleteAMetricProvider } from "./metric-providers/delete-a-metric-provider";

// Status Embed Config blocks
import { getStatusEmbedConfigSettings } from "./status-embed-config/get-status-embed-config-settings";
import { updateStatusEmbedConfigSettings } from "./status-embed-config/update-status-embed-config-settings";
import { updateStatusEmbedConfigSettingsPut } from "./status-embed-config/update-status-embed-config-settings-put";

// permissions blocks
import { updateAUsersRolePermissions } from "./permissions/update-a-users-role-permissions";

// Users blocks
import { getAUsersPermissions } from "./users/get-a-users-permissions";
import { deleteAUser } from "./users/delete-a-user";
import { createAUser } from "./users/create-a-user";
import { getAListOfUsers } from "./users/get-a-list-of-users";

/**
 * Dictionary of all available blocks organized by category
 */
export const blocks = {
  getAListOfPages,
  updateAPage,
  updateAPagePut,
  getAPage,
  addAPageAccessUser,
  getAListOfPageAccessUsers,
  updatePageAccessUser,
  updatePageAccessUserPut,
  deletePageAccessUser,
  getPageAccessUser,
  addComponentsForPageAccessUser,
  addComponentsForPageAccessUserPut,
  replaceComponentsForPageAccessUser,
  removeComponentsForPageAccessUser,
  getComponentsForPageAccessUser,
  removeComponentForPageAccessUser,
  addMetricsForPageAccessUser,
  addMetricsForPageAccessUserPut,
  replaceMetricsForPageAccessUser,
  deleteMetricsForPageAccessUser,
  getMetricsForPageAccessUser,
  deleteMetricForPageAccessUser,
  getAListOfPageAccessGroups,
  createAPageAccessGroup,
  getAPageAccessGroup,
  updateAPageAccessGroup,
  updateAPageAccessGroupPut,
  removeAPageAccessGroup,
  addComponentsToPageAccessGroup,
  addComponentsToPageAccessGroupPut,
  replaceComponentsForAPageAccessGroup,
  deleteComponentsForAPageAccessGroup,
  listComponentsForAPageAccessGroup,
  removeAComponentFromAPageAccessGroup,
  resendConfirmationsToAListOfSubscribers,
  unsubscribeAListOfSubscribers,
  reactivateAListOfSubscribers,
  getAHistogramOfSubscribersByTypeAndThenState,
  getACountOfSubscribersByType,
  getAListOfUnsubscribedSubscribers,
  createASubscriber,
  getAListOfSubscribers,
  resendConfirmationToASubscriber,
  unsubscribeASubscriber,
  updateASubscriber,
  getASubscriber,
  createATemplate,
  getAListOfTemplates,
  createAnIncident,
  getAListOfIncidents,
  getAListOfActiveMaintenances,
  getAListOfUpcomingIncidents,
  getAListOfScheduledIncidents,
  getAListOfUnresolvedIncidents,
  deleteAnIncident,
  updateAnIncident,
  updateAnIncidentPut,
  getAnIncident,
  updateAPreviousIncidentUpdate,
  updateAPreviousIncidentUpdatePut,
  createAnIncidentSubscriber,
  getAListOfIncidentSubscribers,
  unsubscribeAnIncidentSubscriber,
  getAnIncidentSubscriber,
  resendConfirmationToAnIncidentSubscriber,
  getPostmortem,
  createPostmortem,
  deletePostmortem,
  publishPostmortem,
  revertPostmortem,
  createAComponent,
  getAListOfComponents,
  updateAComponent,
  updateAComponentPut,
  deleteAComponent,
  getAComponent,
  getUptimeDataForAComponent,
  removePageAccessUsersFromComponent,
  addPageAccessUsersToAComponent,
  removePageAccessGroupsFromAComponent,
  addPageAccessGroupsToAComponent,
  createAComponentGroup,
  getAListOfComponentGroups,
  updateAComponentGroup,
  updateAComponentGroupPut,
  deleteAComponentGroup,
  getAComponentGroup,
  getUptimeDataForAComponentGroup,
  addDataPointsToMetrics,
  getAListOfMetrics,
  updateAMetric,
  updateAMetricPut,
  deleteAMetric,
  getAMetric,
  resetDataForAMetric,
  addDataToAMetric,
  listMetricsForAMetricProvider,
  createAMetricForAMetricProvider,
  getAListOfMetricProviders,
  createAMetricProvider,
  getAMetricProvider,
  updateAMetricProvider,
  updateAMetricProviderPut,
  deleteAMetricProvider,
  getStatusEmbedConfigSettings,
  updateStatusEmbedConfigSettings,
  updateStatusEmbedConfigSettingsPut,
  updateAUsersRolePermissions,
  getAUsersPermissions,
  deleteAUser,
  createAUser,
  getAListOfUsers,
} as const;

// Named exports for individual blocks
export {
  getAListOfPages,
  updateAPage,
  updateAPagePut,
  getAPage,
  addAPageAccessUser,
  getAListOfPageAccessUsers,
  updatePageAccessUser,
  updatePageAccessUserPut,
  deletePageAccessUser,
  getPageAccessUser,
  addComponentsForPageAccessUser,
  addComponentsForPageAccessUserPut,
  replaceComponentsForPageAccessUser,
  removeComponentsForPageAccessUser,
  getComponentsForPageAccessUser,
  removeComponentForPageAccessUser,
  addMetricsForPageAccessUser,
  addMetricsForPageAccessUserPut,
  replaceMetricsForPageAccessUser,
  deleteMetricsForPageAccessUser,
  getMetricsForPageAccessUser,
  deleteMetricForPageAccessUser,
  getAListOfPageAccessGroups,
  createAPageAccessGroup,
  getAPageAccessGroup,
  updateAPageAccessGroup,
  updateAPageAccessGroupPut,
  removeAPageAccessGroup,
  addComponentsToPageAccessGroup,
  addComponentsToPageAccessGroupPut,
  replaceComponentsForAPageAccessGroup,
  deleteComponentsForAPageAccessGroup,
  listComponentsForAPageAccessGroup,
  removeAComponentFromAPageAccessGroup,
  resendConfirmationsToAListOfSubscribers,
  unsubscribeAListOfSubscribers,
  reactivateAListOfSubscribers,
  getAHistogramOfSubscribersByTypeAndThenState,
  getACountOfSubscribersByType,
  getAListOfUnsubscribedSubscribers,
  createASubscriber,
  getAListOfSubscribers,
  resendConfirmationToASubscriber,
  unsubscribeASubscriber,
  updateASubscriber,
  getASubscriber,
  createATemplate,
  getAListOfTemplates,
  createAnIncident,
  getAListOfIncidents,
  getAListOfActiveMaintenances,
  getAListOfUpcomingIncidents,
  getAListOfScheduledIncidents,
  getAListOfUnresolvedIncidents,
  deleteAnIncident,
  updateAnIncident,
  updateAnIncidentPut,
  getAnIncident,
  updateAPreviousIncidentUpdate,
  updateAPreviousIncidentUpdatePut,
  createAnIncidentSubscriber,
  getAListOfIncidentSubscribers,
  unsubscribeAnIncidentSubscriber,
  getAnIncidentSubscriber,
  resendConfirmationToAnIncidentSubscriber,
  getPostmortem,
  createPostmortem,
  deletePostmortem,
  publishPostmortem,
  revertPostmortem,
  createAComponent,
  getAListOfComponents,
  updateAComponent,
  updateAComponentPut,
  deleteAComponent,
  getAComponent,
  getUptimeDataForAComponent,
  removePageAccessUsersFromComponent,
  addPageAccessUsersToAComponent,
  removePageAccessGroupsFromAComponent,
  addPageAccessGroupsToAComponent,
  createAComponentGroup,
  getAListOfComponentGroups,
  updateAComponentGroup,
  updateAComponentGroupPut,
  deleteAComponentGroup,
  getAComponentGroup,
  getUptimeDataForAComponentGroup,
  addDataPointsToMetrics,
  getAListOfMetrics,
  updateAMetric,
  updateAMetricPut,
  deleteAMetric,
  getAMetric,
  resetDataForAMetric,
  addDataToAMetric,
  listMetricsForAMetricProvider,
  createAMetricForAMetricProvider,
  getAListOfMetricProviders,
  createAMetricProvider,
  getAMetricProvider,
  updateAMetricProvider,
  updateAMetricProviderPut,
  deleteAMetricProvider,
  getStatusEmbedConfigSettings,
  updateStatusEmbedConfigSettings,
  updateStatusEmbedConfigSettingsPut,
  updateAUsersRolePermissions,
  getAUsersPermissions,
  deleteAUser,
  createAUser,
  getAListOfUsers,
};
