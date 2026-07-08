export function paginationUsers(req, res, next) {
  const page = Number(req.query.page) || 1;
  const results = Number(req.query.results) || 10;

  req.pagination = {
    limit: results,
    offset: (page - 1) * results,
  };

  next();
}

export function paginationPhones(req, res, next) {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const results = Math.min(Math.max(Number(req.query.results) || 10, 1), 100);

  req.pagination = {
    limit: results,
    offset: (page - 1) * results,
  };

  next();
}
