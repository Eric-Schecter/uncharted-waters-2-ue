#include "TextureDataUpdater.h"

#include "Engine/TextureRenderTarget2D.h"
#include "RenderingThread.h"
#include "RHICommandList.h"

bool UTextureDataUpdater::UpdateRenderTarget(UTextureRenderTarget2D* RenderTarget, const TArray<int32>& Data, int32 Width, int32 Height)
{
    if (!RenderTarget)
    {
        UE_LOG(LogTemp, Error, TEXT("no RenderTarget"));
        return false;   
    }
    
    if (Data.Num() < Width * Height)
    {
        UE_LOG(LogTemp, Error, TEXT("Data Mismatch"));
        return false;   
    }

    if (RenderTarget->RenderTargetFormat != RTF_R32f)
    {
        UE_LOG(LogTemp, Error, TEXT("UpdateRenderTarget: should be R32f"));
        return false;
    }
    
    const int32 PixelCount = Width * Height;
    TArray<FFloat32> FloatData;
    FloatData.SetNumUninitialized(PixelCount);
    for (int32 i = 0; i < PixelCount; i++)
    {
        FloatData[i] = Data[i];
    }

    const int32 DataSize = PixelCount * sizeof(FFloat32);
    uint8* DataCopy = static_cast<uint8*>(FMemory::Malloc(DataSize));
    FMemory::Memcpy(DataCopy, FloatData.GetData(), DataSize);
    
    FUpdateTextureRegion2D Region;
    Region.DestX = 0; 
    Region.DestY = 0;
    Region.SrcX  = 0; 
    Region.SrcY  = 0;
    Region.Width  = Width;
    Region.Height = Height;
    
    FTextureRenderTargetResource* RTResource = RenderTarget->GameThread_GetRenderTargetResource();
    if (!RTResource)
    {
        UE_LOG(LogTemp, Error, TEXT("no RTResource"));
        FMemory::Free(DataCopy);
        return false;
    }

    ENQUEUE_RENDER_COMMAND(UpdateRenderTargetData)(
        [RTResource, Region, DataCopy, Width, DataSize](FRHICommandListImmediate& RHICmdList)
        {
            const FTextureRHIRef& TextureRHI = RTResource->GetRenderTargetTexture();
            if (!TextureRHI)
            {
                UE_LOG(LogTemp, Error, TEXT("no TextureRHI"));
                return;
            }

            const uint32 SourcePitch = Width * sizeof(FFloat32);
            FUpdateTextureRegion2D RegionCopy = Region; 

            RHIUpdateTexture2D(
                TextureRHI,
                0,           
                RegionCopy,
                SourcePitch,
                DataCopy
            );
            
            FMemory::Free(DataCopy);
        });
    
    return true;
}