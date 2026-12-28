// Cloudflare Pages Function: POST /api/form. The work is in server/form.js.
import { connect } from 'cloudflare:sockets';
import { handleForm } from '../../server/form.js';

export const onRequestPost = ({ request, env }) => handleForm(request, env, connect);
