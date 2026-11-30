export const containerOperations = ['Stuffing', 'Unstuffing'];
export const containerSizes = ['20ft', '40ft'];

export const emptyContainerDetails = {
  operation: '',
  containerSize: '',
  quantity: '1',
  jobLocation: '',
  preferredDate: '',
  handlingRequirements: '',
};

export function isMaxwellServiceRequest(source, inquiryType) {
  return source === 'Maxwell Excel' && inquiryType === 'Maxwell Container Service';
}

export function prepareContainerDetails(details) {
  if (!containerOperations.includes(details.operation)) {
    throw new Error('Please choose stuffing or unstuffing.');
  }
  if (!containerSizes.includes(details.containerSize)) {
    throw new Error('Please choose a 20ft or 40ft container.');
  }
  const quantity = Number(details.quantity);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) {
    throw new Error('Enter a container quantity between 1 and 999.');
  }
  const jobLocation = details.jobLocation.trim();
  if (!jobLocation) {
    throw new Error('Please enter the Singapore job location or area.');
  }
  return {
    container_operation: details.operation,
    container_size: details.containerSize,
    container_quantity: quantity,
    job_location: jobLocation,
    preferred_date: details.preferredDate || 'To be confirmed',
    handling_requirements: details.handlingRequirements.trim() || 'To be discussed',
  };
}
