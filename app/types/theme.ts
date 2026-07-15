export type HeaderStyle =
  | "transparent"
  | "solid"
  | "glass"
  | "dark"
  | "light"

export type ButtonStyle =
  | "rounded"
  | "pill"
  | "square"

export type CardStyle =
  | "soft"
  | "bordered"
  | "glass"
  | "shadow"

export type FooterStyle =
  | "dark"
  | "light"
  | "gradient"
  | "glass"

export type ThemeTemplate = {
  id: number
  name: string
  code: string
  description?: string | null

  preview_image?: string | null
  preview_image_url?: string | null

  header_style: HeaderStyle
  header_background: string
  header_text_color: string
  header_active_color: string
  header_blur: boolean

  primary_color: string
  secondary_color: string
  accent_color: string
  background_color: string
  surface_color: string
  text_color: string
  muted_text_color: string

  font_family: string
  border_radius: string

  button_style: ButtonStyle
  card_style: CardStyle

  footer_style: FooterStyle
  footer_background: string
  footer_text_color: string
  footer_muted_color: string
  footer_border_color: string

  is_active: boolean
  sort_order: number
}

export type SiteTheme = {
  id: number
  theme_template: number | null

  logo?: string | null
  logo_url?: string | null
  white_logo?: string | null
  white_logo_url?: string | null
  favicon?: string | null
  favicon_url?: string | null

  header_style?: HeaderStyle | ""
  header_background?: string
  header_text_color?: string
  header_active_color?: string
  header_blur?: boolean | null

  primary_color?: string
  secondary_color?: string
  accent_color?: string
  background_color?: string
  surface_color?: string
  text_color?: string
  muted_text_color?: string

  font_family?: string
  border_radius?: string

  button_style?: ButtonStyle | ""
  card_style?: CardStyle | ""

  footer_style?: FooterStyle | ""
  footer_background?: string
  footer_text_color?: string
  footer_muted_color?: string
  footer_border_color?: string

  custom_css?: string
  is_active: boolean

  resolved_theme?: Record<string, any>
}