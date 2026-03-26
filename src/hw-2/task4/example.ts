import DomShot from "./DomShot";

// i honestly couldnt come up with a good way to test this since we cant access a page in pure node ts,
// but this *should* work

// get element to screenshot
const el = document.getElementById("app") as HTMLElement;

// make a screenshot, returns a promise with the pic as base64 string
const url = DomShot.capture(el);
console.log(url);

// make a screenshot with custom params
const url2 = DomShot.capture(el, { scale: 2, format: "webp" });

// download the screenshot, returns a Promise<void>
DomShot.download(el, "screenshot", {format: "jpeg", quality: 0.8});

// list all available formats
const formats = DomShot.getSupportedFormats();
console.log(formats);

// get current version
console.log(DomShot.version);


// and ts should catch all these compile time errors
// @ts-expect-error (scale must be number)
DomShot.capture(el, { scale: "two" });

// @ts-expect-error ("bmp" is not a valid ImageFormat)
DomShot.capture(el, { format: "bmp" });

// @ts-expect-error (element must be HTMLElement)
DomShot.capture("not element");