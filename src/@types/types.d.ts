declare module '*.webp' {
  const value: any;
  export default value;
}
declare module '*.png' {
  const value: any;
  export default value;
}

declare module globalThis {
  var token: string;
  var childId: number;
}
