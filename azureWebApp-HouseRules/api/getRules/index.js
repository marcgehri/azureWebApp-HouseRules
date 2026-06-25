'use strict';

const defaultRules = require('../defaultRules');

const CONTAINER = 'house-rules';
const BLOB = 'rules.json';

module.exports = async function (context, req) {
    try {
        const connStr = process.env.AZURE_STORAGE_CONNECTION_STRING;

        if (!connStr || connStr === 'UseDevelopmentStorage=true') {
            // Return built-in defaults when storage is not configured
            context.res = {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
                body: defaultRules
            };
            return;
        }

        let BlobServiceClient;
        try {
            ({ BlobServiceClient } = require('@azure/storage-blob'));
        } catch (err) {
            context.log.warn('Storage SDK not available, returning default rules:', err.message);
            context.res = {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
                body: defaultRules
            };
            return;
        }

        const blobClient = new BlobServiceClient(connStr)
            .getContainerClient(CONTAINER)
            .getBlobClient(BLOB);

        if (!(await blobClient.exists())) {
            context.res = {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
                body: defaultRules
            };
            return;
        }

        const download = await blobClient.download();
        const content = await streamToText(download.readableStreamBody);

        context.res = {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
            body: content
        };
    } catch (err) {
        context.log.error('getRules error:', err.message);
        context.res = {
            status: 500,
            body: { error: 'Failed to load rules' }
        };
    }
};

async function streamToText(readable) {
    const chunks = [];
    for await (const chunk of readable) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    return Buffer.concat(chunks).toString('utf8');
}
