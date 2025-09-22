# JalNet Design Guidelines

## Design Approach: Reference-Based
**Selected Reference**: Drawing inspiration from **Linear** (productivity/dashboard interface) combined with **Mapbox/ArcGIS** (geospatial visualization) for a professional, data-focused groundwater monitoring application.

**Justification**: This is a utility-focused, information-dense application requiring efficiency and clarity for researchers, policymakers, and the public to monitor critical groundwater data.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Dark Mode: `220 15% 15%` (charcoal background), `220 20% 85%` (light text)
- Light Mode: `220 10% 98%` (off-white background), `220 25% 25%` (dark text)
- Brand Accent: `195 85% 45%` (water blue for primary actions and data highlights)

**Status Colors:**
- Success/Normal: `145 70% 45%` (safe groundwater levels)
- Warning: `35 85% 55%` (concerning levels)
- Critical: `0 75% 55%` (critical low levels)

### Typography
- **Primary Font**: Inter (Google Fonts) - clean, readable for data-heavy interfaces
- **Monospace**: JetBrains Mono for data values, coordinates, and timestamps
- **Hierarchy**: text-xs to text-2xl, weights from 400-600

### Layout System
**Spacing Units**: Tailwind units of 2, 4, 8, and 16 (p-2, m-4, gap-8, pt-16)
- Consistent 8px grid system for predictable spacing
- Dense information layout without feeling cramped

### Component Library

**Navigation:**
- Fixed sidebar with station search and filters
- Top navigation bar with user profile and alerts
- Breadcrumb navigation for station drill-downs

**Data Displays:**
- Interactive map as primary interface element
- Time-series charts with zoom/pan capabilities
- Station cards with key metrics and status indicators
- Data tables with sorting and filtering

**Forms & Controls:**
- Clean input fields with subtle borders
- Toggle switches for map layers and data views
- Date range pickers for historical data analysis

**Overlays:**
- Modal dialogs for station details and reports
- Toast notifications for real-time alerts
- Loading states with skeleton screens

## Layout Strategy

**Primary Interface:**
- Split-screen layout: Interactive map (70%) + Station details panel (30%)
- Collapsible sidebar for station list and filters
- Bottom sheet on mobile for station information

**Dashboard Views:**
- Grid-based layout for multiple station monitoring
- Responsive card system adapting from 1-4 columns based on screen size

## Key Design Principles

1. **Data Clarity**: Information hierarchy that prioritizes critical groundwater metrics
2. **Spatial Context**: Map-centric design reflecting the geographic nature of the data
3. **Real-time Awareness**: Visual indicators for live data updates and alerts
4. **Mobile Optimization**: Touch-friendly interface for field researchers
5. **Professional Aesthetic**: Clean, trustworthy design appropriate for policy decisions

## Images
- **Hero Image**: None - prioritize immediate access to the monitoring map
- **Station Photos**: Placeholder images for DWLR station locations when available
- **Empty States**: Simple illustrations for no-data scenarios using the brand blue color scheme

## Accessibility Notes
- Maintain consistent dark mode across all components including form inputs
- High contrast ratios for data readability
- Screen reader support for map interactions and data tables
- Keyboard navigation for all interactive elements