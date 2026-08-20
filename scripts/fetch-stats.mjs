import https from 'node:https';

const ORG_NAME = 'caipirasaas-dev';

async function fetchOrgRepos() {
  console.log(`Fetching public repositories for org: ${ORG_NAME}...`);

  const options = {
    hostname: 'api.github.com',
    path: `/orgs/${ORG_NAME}/repos?per_page=100&sort=updated`,
    method: 'GET',
    headers: {
      'User-Agent': 'Node-CaipiraSaaS-Profile-Bot',
      Accept: 'application/vnd.github.v3+json',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `token ${process.env.GITHUB_TOKEN}` } : {}),
    },
  };

  return new Promise((resolve) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (Array.isArray(parsed)) {
            console.log(`✓ Retrieved ${parsed.length} public repos.`);
            resolve(parsed);
          } else {
            console.log('ℹ GitHub API response:', parsed.message || 'No repos found');
            resolve([]);
          }
        } catch {
          console.warn('⚠️ Could not parse JSON from GitHub API. Continuing.');
          resolve([]);
        }
      });
    });

    req.on('error', (e) => {
      console.warn('⚠️ Network fetch failed (offline or rate-limited):', e.message);
      resolve([]);
    });

    req.setTimeout(5000, () => {
      req.destroy();
      console.warn('⚠️ Request timed out. Continuing offline.');
      resolve([]);
    });

    req.end();
  });
}

const repos = await fetchOrgRepos();
console.log('Stats check finished. Repos count:', repos.length);
