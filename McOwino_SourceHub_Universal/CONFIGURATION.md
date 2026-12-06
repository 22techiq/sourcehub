# Project registration

Register a project from a trusted terminal or private admin tool. Never expose `ADMIN_API_KEY` in browser code.

```bash
curl -X POST "https://sourcehub.yourdomain.com/api/admin-projects" \
 -H "Content-Type: application/json" \
 -H "X-Admin-Key: YOUR_ADMIN_API_KEY" \
 -d '{"projectId":"rentflow","name":"RentFlow by McOwino","price":5000,"currency":"KES","fileId":"DRIVE_FILE_ID","active":true,"allowedHosts":["rentflow.yourdomain.com"]}'
```

The Drive ZIP must remain private and accessible to the Apps Script owner account. The `allowedHosts` property is recorded for configuration; add explicit server-side host enforcement before production.
