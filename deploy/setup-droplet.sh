#!/usr/bin/env bash
# One-time setup for a fresh Debian 13 droplet. Run as root from a copy of this folder:
#   bash setup-droplet.sh "ssh-ed25519 AAAA... github-actions-deploy"
# The argument is the public half of the key GitHub Actions uses to upload each build.
set -euo pipefail

deploy_key="${1:?Pass the GitHub Actions deploy public key as the first argument.}"
here="$(cd "$(dirname "$0")" && pwd)"

. /etc/os-release
if [ "${ID}" != debian ] || [ "${VERSION_ID%%.*}" -lt 13 ]; then
  echo "This script expects Debian 13 or newer (found ${PRETTY_NAME})." >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get -y upgrade
apt-get install -y nginx nodejs rsync ufw certbot python3-certbot-nginx unattended-upgrades

# The smallest droplet has 512 MB of memory; swap keeps updates and certbot from running out.
if ! swapon --show | grep -q /swapfile; then
  fallocate -l 1G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo "/swapfile none swap sw 0 0" >> /etc/fstab
fi

# Security updates install themselves.
dpkg-reconfigure -f noninteractive unattended-upgrades

ufw allow OpenSSH
ufw allow "Nginx Full"
ufw --force enable

# GitHub Actions signs in as "deploy" and may only upload files and restart the CMS service.
id deploy >/dev/null 2>&1 || adduser --disabled-password --gecos "" deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
grep -qxF "${deploy_key}" /home/deploy/.ssh/authorized_keys 2>/dev/null \
  || echo "${deploy_key}" >> /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys
chmod 600 /home/deploy/.ssh/authorized_keys
echo "deploy ALL=(root) NOPASSWD: /usr/bin/systemctl restart nkb-admin" > /etc/sudoers.d/nkb-deploy
chmod 440 /etc/sudoers.d/nkb-deploy
visudo -cf /etc/sudoers.d/nkb-deploy

install -d -o deploy -g deploy /var/www/nkb/site /opt/nkb-admin

# CMS secrets live only on the server. Fill these in, then restart the service.
if [ ! -f /etc/nkb-admin.env ]; then
  install -m 600 /dev/null /etc/nkb-admin.env
  cat > /etc/nkb-admin.env <<'ENV'
NKB_ADMIN_PASSWORD_HASH=
NKB_ADMIN_SESSION_KEY=
NKB_CMS_GITHUB_TOKEN=
ENV
fi

install -m 644 "${here}/nkb-admin.service" /etc/systemd/system/nkb-admin.service
systemctl daemon-reload
systemctl enable nkb-admin

install -m 644 "${here}/nginx.conf" /etc/nginx/sites-available/nkb
ln -sf /etc/nginx/sites-available/nkb /etc/nginx/sites-enabled/nkb
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "Droplet ready. Node $(node --version), $(nginx -v 2>&1)."
echo "Next: fill in /etc/nkb-admin.env, then run the GitHub deploy workflow."
