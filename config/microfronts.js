module.exports = {
  remoteList: [], //example: [example]
  permissionsByAPIs: [
    { route: 'get-tech', permission: 'bo.avengers.ironman' },
    { route: 'get-products', permission: 'bo.avengers.ironman' },
    { route: 'set-products', permission: 'bo.avengers.ironman#set-products', method: 'POST' },
    { route: 'menu', permission: 'bo.avengers.ironman' },
  ],
  permissionOfModule: 'bo.averangers.ironman',
};
