const wait = (delayInSeconds) => {
  return new Promise((resolve) => {
    setTimeout(resolve, delayInSeconds * 1000);
  });
};

export default wait;
