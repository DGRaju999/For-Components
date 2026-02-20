import React from "react";
import { Component } from "../components/types/models";
import { createComponentResolver } from "./registry";


// content type resolver
function getContentType(node: any): string | null {
  return node?.sys?.__typename || node?.sys?.contentType?.sys?.id || null;
}

export function renderComponents(
  components: Component[] | undefined,
  includes?:any
): React.ReactNode {
  if (!components?.length) return null;

  const resolveComponent = createComponentResolver();
  const output: React.ReactNode[] = [];

  for (const node of components) {
    if (!node) continue;

    const contentType = getContentType(node);
    if (!contentType) continue;

    const Comp = resolveComponent(contentType);
    if (!Comp) continue;

    output.push(
      <React.Fragment key={node.sys?.id}>
        <Comp fields={node.fields} includes={includes}/>
      </React.Fragment>
    );
  }

  return output;
}