import { NextResponse } from "next/server"
import path from "path"
import { readFile } from "fs/promises"

type Holding = {
  rowNo: number;
  name: string;
  purchasePrice: number;
  quantity: number;
  investment: number;
  portfolioPct: number;
  symbol: string | null;
  cmp: number | null;
  presentValue: number;
  gainLoss: number;
  gainLossPct: number | null;
  pe: number | null;
  latestEarnings: number | null;
}

type SectorSummary = {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  sectorGainLoss: number;
}

async function loadjson<T>(relativePath: string): Promise<T>{
    const filepath  = path.join(process.cwd(), relativePath);
    const raw = await readFile(filepath, 'utf-8'); // convert the data from json file to object
    return JSON.parse(raw) as T
}

export async function GET() {
    try {
       const holdings = await loadjson<Holding[]>('app/data/holdings_clean.json')
        const sectorSummaries = await loadjson<SectorSummary[]>('app/data/sector_summaries.json')

        return NextResponse.json({ holdings, sectorSummaries }) 
    } catch (error) {
        console.error("Error loading JSON data:", error);
        return NextResponse.json({ error: "Failed to load data" }, { status: 500 });
    }

}


