/**
 * `/cv` is not a page: the route throws a redirect to the right PDF before
 * anything renders. This component exists so the route has something to name,
 * and so a reader on a slow connection sees a word rather than a blank body.
 */
export const ResumeRedirectScreen = () => null;
