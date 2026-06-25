'use strict';

const CONTAINER = 'house-rules';
const BLOB = 'rules.json';
const REQUIRED_LANGS = ['en', 'de', 'es'];

module.exports = async function (context, req) {
    // Verify SWA authentication via client principal header
    const principalHeader = req.headers['x-ms-client-principal'];
    if (!principalHeader) {
        context.res = { status: 401, body: { error: 'Unauthorized' } };
        return;
    }

    let principal;
    try {
        principal = JSON.parse(Buffer.from(principalHeader, 'base64').toString('utf8'));
    } catch {
        context.res = { status: 401, body: { error: 'Invalid authentication token' } };
        return;
    }

    if (!principal || !principal.userId) {
        context.res = { status: 401, body: { error: 'Unauthorized' } };
        return;
    }

    // Validate request body
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        context.res = { status: 400, body: { error: 'Request body must be a JSON object' } };
        return;
    }

    for (const lang of REQUIRED_LANGS) {
        if (!body[lang] || typeof body[lang].title !== 'string' || typeof body[lang].sections !== 'object') {
            context.res = { status: 400, body: { error: `Missing or invalid language data: ${lang}` } };
            return;
        }
    }

    const connStr = process.env.AZURE_STORAGE_CONNECTION_STRING;
    if (!connStr || connStr === 'UseDevelopmentStorage=true') {
        context.res = { status: 503, body: { error: 'Storage not configured on this environment' } };
        return;
    }

    let BlobServiceClient;
    try {
        ({ BlobServiceClient } = require('@azure/storage-blob'));
    } catch (err) {
        context.log.error('Storage SDK not available:', err.message);
        context.res = {
            status: 503,
            body: { error: 'Storage SDK unavailable on this environment' }
        };
        return;
    }

    try {
        const containerClient = new BlobServiceClient(connStr).getContainerClient(CONTAINER);
        await containerClient.createIfNotExists();

        const content = JSON.stringify(body, null, 2);
        const blockBlobClient = containerClient.getBlockBlobClient(BLOB);
        await blockBlobClient.upload(Buffer.from(content, 'utf8'), Buffer.byteLength(content), {
            blobHTTPHeaders: { blobContentType: 'application/json' },
            overwrite: true
        });

        context.log.info(`Rules updated by user: ${principal.userDetails || principal.userId}`);
        context.res = { status: 200, body: { success: true } };
    } catch (err) {
        context.log.error('updateRules error:', err.message);
        context.res = { status: 500, body: { error: 'Failed to save rules' } };
    }
};
