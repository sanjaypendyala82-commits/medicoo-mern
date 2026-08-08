/**
 * Reusable helper to apply search, filter, sort and pagination
 * to any Mongoose query, driven by req.query.
 *
 * Usage:
 *   const features = new QueryFeatures(Model.find(baseFilter), req.query)
 *     .search(['name', 'description'])
 *     .filter()
 *     .sort()
 *     .paginate();
 *   const results = await features.query;
 *   const meta = await features.getMeta(Model, baseFilter);
 */
class QueryFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
    this.searchFields = [];
  }

  search(fields = []) {
    this.searchFields = fields;
    if (this.queryString.q && fields.length) {
      const regex = new RegExp(this.queryString.q.trim(), 'i');
      this.query = this.query.or(fields.map((field) => ({ [field]: regex })));
    }
    return this;
  }

  filter() {
    const excluded = ['page', 'sort', 'limit', 'fields', 'q', 'all'];
    const queryObj = { ...this.queryString };
    excluded.forEach((field) => delete queryObj[field]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  paginate() {
    const page = parseInt(this.queryString.page, 10) || 1;
    const limit = parseInt(this.queryString.limit, 10) || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    this.page = page;
    this.limit = limit;
    return this;
  }

  async getMeta(Model, baseFilter = {}) {
    const filterConditions = { ...baseFilter };

    const excluded = ['page', 'sort', 'limit', 'fields', 'q', 'all'];
    const queryObj = { ...this.queryString };
    excluded.forEach((field) => delete queryObj[field]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
    Object.assign(filterConditions, JSON.parse(queryStr));

    if (this.searchFields && this.searchFields.length && this.queryString.q) {
      const regex = new RegExp(this.queryString.q.trim(), 'i');
      filterConditions.$or = this.searchFields.map((field) => ({ [field]: regex }));
    }

    const total = await Model.countDocuments(filterConditions);
    const page = this.page || 1;
    const limit = this.limit || 10;
    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
      hasNextPage: page * limit < total,
      hasPrevPage: page > 1,
    };
  }
}

module.exports = QueryFeatures;

