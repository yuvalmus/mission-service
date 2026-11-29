import { loadEnv } from 'config/env.config';
import { STATIONS } from 'constants/app.constants';
import { createContainer } from '../src/app.container';

describe('createContainer', () => {
  const saved = { ...process.env };

  afterEach(() => {
    process.env = { ...saved };
  });

  const create = (station: string) => {
    Object.assign(process.env, { STATION: station, NODE_NAME: 'station-a', MESH_PEERS: '', LOG_LEVEL: 'fatal' });
    return createContainer(loadEnv());
  };

  it('runs the Ground station on Postgres without the mesh', () => {
    const container = create(STATIONS.GROUND);

    expect(container.postgres).toBeDefined();
    expect(container.tombstoneCollector).toBeDefined();
    expect(container.pglogicalMesh).toBeUndefined();
    expect(container.syncController).toBeUndefined();
    expect(container.entityHistoryController).toBeUndefined();
  });

  it('wires the mesh on the Edge station', () => {
    const container = create(STATIONS.EDGE);

    expect(container.postgres).toBeDefined();
    expect(container.tombstoneCollector).toBeDefined();
    expect(container.pglogicalMesh).toBeDefined();
    expect(container.syncController).toBeDefined();
    expect(container.entityHistoryController).toBeDefined();
  });
});
