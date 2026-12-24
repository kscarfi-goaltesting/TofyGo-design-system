#!/usr/bin/env node
// Yapay zekâ araçları bu dosyayı açar ve stdin/stdout üzerinden konuşur. stdout'a başka hiçbir şey yazılmaz.
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { createServer } from './index.ts';

await createServer().connect(new StdioServerTransport());
