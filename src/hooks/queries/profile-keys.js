const profileKeys = {
  all: ["profiles"],
  me: () => [...profileKeys.all, "me"],
  detail: (userId) => [...profileKeys.all, "detail", userId],
};

export default profileKeys;
