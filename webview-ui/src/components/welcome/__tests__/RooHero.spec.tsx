import { render, screen } from "@/utils/test-utils"

import RooHero from "../RooHero"

describe("RooHero", () => {
	const originalImagesBaseUri = (window as Window & { IMAGES_BASE_URI?: string }).IMAGES_BASE_URI

	beforeEach(() => {
		Object.defineProperty(window, "IMAGES_BASE_URI", {
			value: "/images",
			writable: true,
			configurable: true,
		})
	})

	afterEach(() => {
		Object.defineProperty(window, "IMAGES_BASE_URI", {
			value: originalImagesBaseUri,
			writable: true,
			configurable: true,
		})
	})

	it("renders the welcome icon using the icons path", () => {
		render(<RooHero />)

		const image = screen.getByAltText("Gaea AI Pro+ icon") as HTMLImageElement

		expect(image).toBeInTheDocument()
		expect(image.getAttribute("src")).toContain("icons/icon.png")
	})
})
