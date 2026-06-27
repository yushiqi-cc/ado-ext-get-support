# Get Support

A free, open-source Azure DevOps extension that provides a centralized, organization-wide help & support hub for every project member.

## Overview

Managing support documentation across multiple projects is tedious. **Get Support** solves this by giving you a single place to maintain help content — and it automatically appears in every project under the **Get Support** hub.

## Features

- **Project-level help hub** — All team members see the same help content in their project's left navigation
- **Organization-level admin panel** — Administrators edit content once in **Organization Settings → Extensions → Get Support**
- **Markdown with live preview** — Write content in Markdown with GFM support (tables, task lists, code blocks) and see a real-time preview
- **ADO-native look & feel** — Built with `azure-devops-ui`, the extension blends seamlessly into the Azure DevOps interface
- **Dark theme support** — Automatically adapts to the user's theme preference
- **Zero dependencies** — No external services or databases required; uses Azure DevOps Extension Data Service for storage

## Quick Start

1. Install the extension from the [Azure DevOps Marketplace](https://marketplace.visualstudio.com/items?itemName=yushiqi.get-support)
2. As an organization administrator, go to **Organization Settings → Extensions → Get Support**

   ![Get Support Admin Panel](static/images/intro-01.png)

3. Write your help content in Markdown and click **Save**
4. All project members will now see the content under the **Get Support** tab in every project

   ![Get Support Help Hub](static/images/intro-02.png)

## Suggested Content

Use the admin panel to publish:

- Links to internal documentation, wikis, and runbooks
- Support team contact details (email, Slack, Teams)
- Bug reporting guidelines and workflow
- Planned maintenance and outage schedules
- Onboarding resources for new team members

## Open Source

This extension is free and open source. Contributions, issues, and feature requests are welcome.

- **License**: MIT
- **Source code**: [GitHub](https://github.com/yushiqi-cc/ado-ext-get-support)

## Privacy

This extension stores data exclusively in your Azure DevOps organization using the built-in [Extension Data Service](https://learn.microsoft.com/en-us/azure/devops/extend/develop/data-storage). No data is sent to any third-party service.