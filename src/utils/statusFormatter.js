
export const formatStatus = (status) => {
  if (!status) return '';
  
  const statusMap = {
    open: 'Open',
    in_progress: 'In Progress',
    closed: 'Closed',
  };
  
  return statusMap[status.toLowerCase()] || status;
};
