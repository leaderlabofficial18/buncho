import Page from '../../[slug]/page';

// Old /problems/<category>/<id> links: same redirect as /problems/<id>. `revalidate` has to be written out in each route file.
export const revalidate = 86400;

export default Page;