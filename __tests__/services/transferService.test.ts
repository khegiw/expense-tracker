import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import * as transferService from '../../services/transferService';
import * as assetService from '../../services/assetService';
import { getDatabase, closeDatabase } from '../../services/database';

describe('transferService', () => {
  beforeEach(() => {
    closeDatabase();
    getDatabase();
  });

  afterEach(() => {
    closeDatabase();
  });

  describe('createTransfer', () => {
    it('creates a transfer and updates both assets', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 1000);
      const destAsset = assetService.createAsset('Cash', 500);

      const transferAmount = 200;
      const transfer = transferService.createTransfer({
        fromAssetId: sourceAsset.id,
        toAssetId: destAsset.id,
        amount: transferAmount,
      });

      expect(transfer.id).toBeDefined();
      expect(transfer.fromAssetId).toBe(sourceAsset.id);
      expect(transfer.toAssetId).toBe(destAsset.id);
      expect(transfer.amount).toBe(transferAmount);

      const updatedSource = assetService.getAssetById(sourceAsset.id);
      const updatedDest = assetService.getAssetById(destAsset.id);

      expect(updatedSource?.value).toBe(800);
      expect(updatedDest?.value).toBe(700);
    });

    it('prevents transfer with same source and destination', () => {
      const asset = assetService.createAsset('Bank Account', 1000);

      expect(() => {
        transferService.createTransfer({
          fromAssetId: asset.id,
          toAssetId: asset.id,
          amount: 100,
        });
      }).toThrow('Source and destination assets must be different');
    });

    it('prevents transfer with negative amount', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 1000);
      const destAsset = assetService.createAsset('Cash', 500);

      expect(() => {
        transferService.createTransfer({
          fromAssetId: sourceAsset.id,
          toAssetId: destAsset.id,
          amount: -100,
        });
      }).toThrow('Transfer amount must be a positive number');
    });

    it('prevents transfer with zero amount', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 1000);
      const destAsset = assetService.createAsset('Cash', 500);

      expect(() => {
        transferService.createTransfer({
          fromAssetId: sourceAsset.id,
          toAssetId: destAsset.id,
          amount: 0,
        });
      }).toThrow('Transfer amount must be a positive number');
    });

    it('prevents transfer exceeding source balance', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 100);
      const destAsset = assetService.createAsset('Cash', 500);

      expect(() => {
        transferService.createTransfer({
          fromAssetId: sourceAsset.id,
          toAssetId: destAsset.id,
          amount: 200,
        });
      }).toThrow('Insufficient balance in source asset');
    });

    it('throws error for non-existent source asset', () => {
      const destAsset = assetService.createAsset('Cash', 500);

      expect(() => {
        transferService.createTransfer({
          fromAssetId: 'non-existent-id',
          toAssetId: destAsset.id,
          amount: 100,
        });
      }).toThrow('Source asset not found');
    });

    it('throws error for non-existent destination asset', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 1000);

      expect(() => {
        transferService.createTransfer({
          fromAssetId: sourceAsset.id,
          toAssetId: 'non-existent-id',
          amount: 100,
        });
      }).toThrow('Destination asset not found');
    });

    it('creates transfer with custom date', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 1000);
      const destAsset = assetService.createAsset('Cash', 500);

      const customDate = Date.now() - 86400000;
      const transfer = transferService.createTransfer({
        fromAssetId: sourceAsset.id,
        toAssetId: destAsset.id,
        amount: 100,
        date: customDate,
      });

      expect(transfer.date).toBe(customDate);
    });

    it('ensures atomic asset updates on success', () => {
      const sourceAsset = assetService.createAsset('Bank Account', 1000);
      const destAsset = assetService.createAsset('Cash', 500);

      transferService.createTransfer({
        fromAssetId: sourceAsset.id,
        toAssetId: destAsset.id,
        amount: 300,
      });

      const allAssets = assetService.getAllAssets();
      const source = allAssets.find((a) => a.id === sourceAsset.id);
      const dest = allAssets.find((a) => a.id === destAsset.id);

      expect(source?.value).toBe(700);
      expect(dest?.value).toBe(800);
    });
  });

  describe('getAllTransfers', () => {
    it('returns empty array when no transfers exist', () => {
      const transfers = transferService.getAllTransfers();
      expect(transfers).toEqual([]);
    });

    it('returns all transfers ordered by date descending', () => {
      const asset1 = assetService.createAsset('Asset 1', 1000);
      const asset2 = assetService.createAsset('Asset 2', 1000);

      const transfer1 = transferService.createTransfer({
        fromAssetId: asset1.id,
        toAssetId: asset2.id,
        amount: 100,
        date: 1000,
      });

      const transfer2 = transferService.createTransfer({
        fromAssetId: asset2.id,
        toAssetId: asset1.id,
        amount: 50,
        date: 2000,
      });

      const transfers = transferService.getAllTransfers();

      expect(transfers).toHaveLength(2);
      expect(transfers[0].id).toBe(transfer2.id);
      expect(transfers[1].id).toBe(transfer1.id);
    });
  });

  describe('getTransfersByAsset', () => {
    it('returns transfers where asset is source', () => {
      const asset1 = assetService.createAsset('Asset 1', 1000);
      const asset2 = assetService.createAsset('Asset 2', 1000);

      transferService.createTransfer({
        fromAssetId: asset1.id,
        toAssetId: asset2.id,
        amount: 100,
      });

      const transfers = transferService.getTransfersByAsset(asset1.id);

      expect(transfers).toHaveLength(1);
      expect(transfers[0].fromAssetId).toBe(asset1.id);
      expect(transfers[0].toAssetId).toBe(asset2.id);
    });

    it('returns transfers where asset is destination', () => {
      const asset1 = assetService.createAsset('Asset 1', 1000);
      const asset2 = assetService.createAsset('Asset 2', 1000);

      transferService.createTransfer({
        fromAssetId: asset1.id,
        toAssetId: asset2.id,
        amount: 100,
      });

      const transfers = transferService.getTransfersByAsset(asset2.id);

      expect(transfers).toHaveLength(1);
      expect(transfers[0].fromAssetId).toBe(asset1.id);
      expect(transfers[0].toAssetId).toBe(asset2.id);
    });

    it('returns all transfers where asset is either source or destination', () => {
      const asset1 = assetService.createAsset('Asset 1', 1000);
      const asset2 = assetService.createAsset('Asset 2', 1000);
      const asset3 = assetService.createAsset('Asset 3', 1000);

      transferService.createTransfer({
        fromAssetId: asset1.id,
        toAssetId: asset2.id,
        amount: 100,
      });

      transferService.createTransfer({
        fromAssetId: asset3.id,
        toAssetId: asset1.id,
        amount: 50,
      });

      const transfers = transferService.getTransfersByAsset(asset1.id);

      expect(transfers).toHaveLength(2);
    });

    it('returns empty array for asset with no transfers', () => {
      const asset = assetService.createAsset('Asset 1', 1000);

      const transfers = transferService.getTransfersByAsset(asset.id);

      expect(transfers).toEqual([]);
    });
  });

  describe('getTransferById', () => {
    it('returns transfer by id', () => {
      const asset1 = assetService.createAsset('Asset 1', 1000);
      const asset2 = assetService.createAsset('Asset 2', 1000);

      const transfer = transferService.createTransfer({
        fromAssetId: asset1.id,
        toAssetId: asset2.id,
        amount: 100,
      });

      const found = transferService.getTransferById(transfer.id);

      expect(found).not.toBeNull();
      expect(found?.id).toBe(transfer.id);
    });

    it('returns null for non-existent transfer', () => {
      const found = transferService.getTransferById('non-existent-id');
      expect(found).toBeNull();
    });
  });

  describe('deleteTransfer', () => {
    it('deletes transfer and returns true', () => {
      const asset1 = assetService.createAsset('Asset 1', 1000);
      const asset2 = assetService.createAsset('Asset 2', 1000);

      const transfer = transferService.createTransfer({
        fromAssetId: asset1.id,
        toAssetId: asset2.id,
        amount: 100,
      });

      const deleted = transferService.deleteTransfer(transfer.id);

      expect(deleted).toBe(true);

      const found = transferService.getTransferById(transfer.id);
      expect(found).toBeNull();
    });

    it('returns false for non-existent transfer', () => {
      const deleted = transferService.deleteTransfer('non-existent-id');
      expect(deleted).toBe(false);
    });
  });
});
