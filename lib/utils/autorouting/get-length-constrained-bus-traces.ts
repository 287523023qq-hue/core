import type { SimpleRouteJson, SrjConnectionName } from "./SimpleRouteJson"

export function getLengthConstrainedBusTraces({
  buses,
  traces,
}: Pick<SimpleRouteJson, "buses" | "traces">) {
  if (!buses?.length || !traces?.length) return []

  const constrainedConnections = new Set<SrjConnectionName>()
  for (const bus of buses) {
    if (
      bus.minLength === undefined &&
      bus.maxLength === undefined &&
      bus.maxLengthSkew === undefined
    ) {
      continue
    }
    for (const name of bus.connectionNames) constrainedConnections.add(name)
    if (bus.maxLengthSkew !== undefined) {
      for (const name of bus.lengthMatchToConnectionNames ?? []) {
        constrainedConnections.add(name)
      }
    }
  }

  return traces.filter((trace) =>
    constrainedConnections.has(trace.connection_name),
  )
}
