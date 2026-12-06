export interface DownloadData {
  downloads: Array<{
    downloads: number;
    day: string;
  }>;
  start: string;
  end: string;
  package: string;
}

export interface PackageStats {
  name: string;
  /** Downloads in the last 7 days of data. */
  weeklyCurrent: number;
  /** Downloads in the 7 days before `weeklyCurrent`. */
  weeklyPrevious: number;
  /** Downloads in the 7 days that end 30 days before `weeklyCurrent` ends. */
  weeklyMonthAgo: number;
  /** Downloads in the last 30 days of data. */
  monthlyCurrent: number;
  /**
   * Downloads in the 30 days that end `yearComparisonDays` before
   * `monthlyCurrent` ends. Null when the package is too new to compare.
   */
  monthlyYearAgo: number | null;
  /**
   * Days between the `monthlyYearAgo` and `monthlyCurrent` windows: 364 (52
   * weeks) normally. For a package that is not a year old yet, the days since
   * its first full month of data. Null when it has less than ~9 months.
   */
  yearComparisonDays: number | null;
  /**
   * Number of most-recent days (up to 7) that report zero downloads or have no
   * data at all, indicating the NPM API has not finalized those days yet. All
   * windows are shifted back by this many days so comparisons
   * end on the last day with data. Always 0 for packages without an
   * established download history, where zero-download days are expected.
   */
  dataDelayDays: number;
  /**
   * Number of days in the current month window (last 30 days of data) that
   * reported zero downloads despite an established history and were estimated
   * from the same weekday in nearby weeks.
   */
  estimatedDays: number;
}

export interface ComputedPackageStats {
  packageName: string;
  currentWeekDownloads: number;
  /** Last 7 days vs the 7 days before them. */
  weekChangePercent: number | null;
  /** Last 7 days vs the same 7 days 30 days earlier. */
  monthChangePercent: number | null;
  /**
   * Last 30 days vs the same 30 days 52 weeks earlier. For a package that is
   * not a year old yet, vs its first month, scaled to one year.
   */
  yearChangePercent: number | null;
  /** Months of history the year change uses when less than a year. */
  yearChangeMonths: number | null;
  dataDelayDays: number;
  estimatedDays: number;
}

export class FetchError extends Error {
  readonly status: number;
  readonly response: Response;

  constructor(message: string, status: number, response: Response) {
    super(message);
    this.name = 'FetchError';
    this.status = status;
    this.response = response;
  }
}
