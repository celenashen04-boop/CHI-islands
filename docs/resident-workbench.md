# Resident Workbench

The `resident-workbench` branch is the team preview of the three islands and the resident planting experience. It includes the normal resident UI and a dashboard for reviewing scenes, bridges, and plant growth without playing through the access progression.

## What to review

- Jump between Health & Wellbeing, Sustainability, and Games & Play. Use **Simulate locked bridges** to review the gates.
- **Resident growth stage** uses sample participation and inactivity to show a mix of seeds, sprouts, saplings, young trees, mature trees, and dormant stages. The 24 fictional examples have individual research ideas and discussions. Their tags and emblems show their recorded origin on another island.
- **Auto cycle** synchronizes all sample plants for a demo. Select a single stage to inspect it across the islands. Destination islands use the same growth data before and after arrival.
- Open a plant or select **View idea** to review its details. Try watering, following, and commenting. Returning to **Resident growth stage** restores the workbench user's interactions with the sample ideas to their starting state. A hosted workbench is one shared demo garden.

## Local run

```powershell
$env:TED_MODELING_WORKBENCH = '1'
$env:PORT = '4190'
npm start
```

Open [the local workbench](http://127.0.0.1:4190/workbench). The server listens on localhost and stores demo data under `data/resident-workbench/`.

## Railway preview

Use a separate Railway service with the `resident-workbench` branch as its source. Start it with `npm start` and mount a new volume at `/data`. Set `TED_HOSTED_WORKBENCH=1` and set `TED_WORKBENCH_PASSWORD` to a randomly generated secret of at least 32 characters in the service variables. Use `workbench` as the sign-in username. Share the password separately through the team's password manager. Generate a Railway domain and use `/api/health` as the health check path.

The preview uses the dedicated volume's `resident-workbench/garden.sqlite` and seeds fictional data on entry. The page and API require sign-in over HTTPS. Email delivery is disabled in workbench mode. Keep Serverless off for an always-ready preview on an active Railway plan.
