// src/lib/parseForm.js
import formidable from 'formidable';

// Disable default body parser in Next.js route.js
export const config = {
  api: {
    bodyParser: false,
  },
};

export function parseForm(req) {
  return new Promise((resolve, reject) => {
    const form = formidable({ multiples: false, keepExtensions: true });

    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve({ fields, files });
    });
  });
}
