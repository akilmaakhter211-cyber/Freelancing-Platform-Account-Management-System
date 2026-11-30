const freelancerKeys = {
  all: ["freelancers"],
  lists: () => [...freelancerKeys.all, "list"],
  list: (params) => [...freelancerKeys.lists(), params],
};

export default freelancerKeys;
