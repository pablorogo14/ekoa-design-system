import React from 'react';
import { Markdown } from '@storybook/addon-docs/blocks';
import guidelines from '../../docs/guidelines.md?raw';
import components from '../../docs/components.md?raw';

export const Guidelines = () => <Markdown>{guidelines}</Markdown>;
export const ComponentsGuide = () => <Markdown>{components}</Markdown>;
