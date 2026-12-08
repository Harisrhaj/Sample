import { initEnquiryWidget } from './enquiry-form.js';
import { initLayout } from './layout.js';

initLayout('contact');

initEnquiryWidget({
  formId: 'contact-form',
  statusId: 'contact-status',
  typeSelectId: 'contact-type',
  programmeSelectId: 'contact-programme',
  nameId: 'contact-name',
  phoneId: 'contact-phone',
  emailId: 'contact-email',
  batchId: 'contact-batch',
  messageId: 'contact-message',
  directDetailsId: 'contact-direct-details',
  mapContainerId: 'contact-map-container'
});
